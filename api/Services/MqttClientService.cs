using MQTTnet;
using MQTTnet.Client;
using MQTTnet.Client.Connecting;
using MQTTnet.Client.Disconnecting;
using MQTTnet.Client.Options;

using System.Threading;
using System.Threading.Tasks;
using System.Text.Json;
using System.Linq;
using System;
using System.Collections.Generic;

using Microsoft.EntityFrameworkCore;

using AirQuality.Models;
using AirQuality.Data;
using Microsoft.Extensions.DependencyInjection;

namespace AirQuality.Services
{
    public class MqttClientService : IMqttClientService
    {
        private const string sensor_data = "hku/sensor/#/data";
        private const string sensor_rank = "hku/sensor/#/rank";
        private const string robot_dispenser_status = "mq/RPi1/Sens";
        private const string robot_base_status = "hk_retain/hku/#/robot_status";
        private const string robot_task_list = "hk_retain/hku/#/task_list";

        private IMqttClient _mqttClient;
        private IMqttClientOptions _options;        
        IServiceScopeFactory _scopeFactory;

        public MqttClientService(
            IMqttClientOptions options,
            IServiceScopeFactory scopeFactory
        ) {
            this._scopeFactory = scopeFactory;
            this._options = options;

            _mqttClient = new MqttFactory().CreateMqttClient();
            ConfigureMqttClient();
        }

        private void ConfigureMqttClient()
        {
            _mqttClient.ConnectedHandler = this;
            _mqttClient.DisconnectedHandler = this;
            _mqttClient.ApplicationMessageReceivedHandler = this;
        }

        private string TEMP_get_robot_sn(int id) {
            switch(id)
            {
                case 1:
                    return "DF9AEEDFF5E8F190D6E9F39B1A442A7D";
                case 2:
                    return "DF9AC0D8F5E8F190D6E9F39B1A44047A";
                default:
                    return "";
            }
        }

        public Task HandleApplicationMessageReceivedAsync(MqttApplicationMessageReceivedEventArgs eventArgs)
        {
            System.Console.WriteLine($"mqtt rx { eventArgs.ApplicationMessage.Topic } { DateTime.Now.ToString("dd/MM/yyyy HH:mm:ss.fff") }");
            string msg = eventArgs.ApplicationMessage.ConvertPayloadToString();
            try
            {
                // sensor data
                if (eventArgs.ApplicationMessage.Topic.StartsWith("hku/sensor/")
                    &&
                    eventArgs.ApplicationMessage.Topic.EndsWith("data"))
                {
                    MqttSensorData sd = JsonSerializer.Deserialize<MqttSensorData>(msg);
                    String sensor_id = eventArgs.ApplicationMessage.Topic.Substring(eventArgs.ApplicationMessage.Topic.Length - 17, 12);
                    SensorRecord sr = new SensorRecord
                    {
                        DeviceID = sensor_id,
                        Alert = sd.ALM,
                        PM25 = sd.PM25,
                        Temperature = sd.TEM,
                        RHumidity = sd.RH,
                        VOC = sd.VOC,
                        CO2 = sd.CO2,
                        CreatedTime = sd.TIME
                    };

                    using (var scope = _scopeFactory.CreateScope())
                    {
                        var db = scope.ServiceProvider.GetRequiredService<IAirQualityRepository>();
                        var result = db.AddSensorRecord(sr);
                    }
                } // sensor data
                // sensor ranking
                else if (eventArgs.ApplicationMessage.Topic.StartsWith("hku/sensor/")
                        &&
                        eventArgs.ApplicationMessage.Topic.EndsWith("rank"))
                {
                    MqttSensorData sd = JsonSerializer.Deserialize<MqttSensorData>(msg);
                    SensorRecord sr = new SensorRecord
                    { 
                        DeviceID = sd.sensor,
                        CreatedTime = sd.ts,
                        Rank = sd.rank
                    };
                    using (var scope = _scopeFactory.CreateScope())
                    {
                        var db = scope.ServiceProvider.GetRequiredService<IAirQualityRepository>();
                        var result = db.AddRank(sr);
                        // Console.Write(result);
                    }
                } // sensor ranking
                // dispenser status
                else if (eventArgs.ApplicationMessage.Topic.StartsWith("mq/RPi1/Sens"))
                {
                    MqttDispenserStatusData dd = JsonSerializer.Deserialize<MqttDispenserStatusData>(msg);
                    RobotDispenserMqStatus ds = new RobotDispenserMqStatus
                    {
                        robot_id = TEMP_get_robot_sn(dd.RId),
                        cmd = dd.cmd,
                        val = dd.val,
                        CreatedTime = DateTimeOffset.Now.ToUnixTimeSeconds()
                    };
                    using (var scope = _scopeFactory.CreateScope())
                    {
                        var db = scope.ServiceProvider.GetRequiredService<IRobotRepository>();
                        var result = db.AddRobotDispenserMqStatus(ds);
                    }
                } // dispense status
                // base status
                else if (eventArgs.ApplicationMessage.Topic.StartsWith("hk_retain/hku/")
                        &&
                        eventArgs.ApplicationMessage.Topic.EndsWith("robot_status"))
                {
                    String robot_sn = eventArgs.ApplicationMessage.Topic.Substring(14, 32);
                    MqttBaseStatusData bd = JsonSerializer.Deserialize<MqttBaseStatusData>(msg);
                    RobotBaseMqStatus bs = new RobotBaseMqStatus
                    {
                        robot_id = robot_sn,
                        battery_percentage = bd.battery_percentage,
                        is_localization_enabled = bd.is_localization_enabled,
                        is_dc_in = bd.is_dc_in,
                        is_charging = bd.is_charging,
                        board_temperature = bd.board_temperature,
                        localization_quality = bd.localization_quality,
                        is_map_building_enabled = bd.is_map_building_enabled,
                        CreatedTime = DateTimeOffset.Now.ToUnixTimeSeconds()
                    };
                    using (var scope = _scopeFactory.CreateScope())
                    {
                        var db = scope.ServiceProvider.GetRequiredService<IRobotRepository>();
                        var result = db.AddRobotBaseMqStatus(bs);
                    }
                } // base status
                // robot task
                else if (eventArgs.ApplicationMessage.Topic.StartsWith("hk_retain/hku/")
                        &&
                        eventArgs.ApplicationMessage.Topic.EndsWith("task_list"))
                {
                    // only consider robots with S/N of 32 digits long
                    if (eventArgs.ApplicationMessage.Topic.Length == 56)
                    {
                        // task list
                        String robot_sn = eventArgs.ApplicationMessage.Topic.Substring(14, 32);
                        var json_msg = JsonSerializer.Deserialize<RobotTaskList>(msg);
                        RobotTaskList list = new RobotTaskList {
                            robot_id = robot_sn,
                            json = msg,
                        };
                        using (var scope = _scopeFactory.CreateScope())
                        {
                            var db = scope.ServiceProvider.GetRequiredService<IRobotRepository>();
                            var result = db.AddorUpdateRobotTaskList(list);
                        }
                    }
                    // task list
                } // robot task
            }
            catch (Exception ex)
            {
                System.Console.WriteLine(ex.Message);
            }

            // throw new System.NotImplementedException();
            return Task.CompletedTask;
        }
 
        public async Task<MQTTnet.Client.Publishing.MqttClientPublishReasonCode> PublisbMessageAsync(string topic, string msg)
        {
            System.Console.WriteLine("mqtt publish message");
            var message = new MqttApplicationMessageBuilder()
                .WithTopic(topic)
                .WithPayload(msg)
                .WithExactlyOnceQoS()
                .Build();
            var result = await _mqttClient.PublishAsync(message, CancellationToken.None);
            return result.ReasonCode;
        }

        public Task SendMessage(string topic, string payload)
        {
            // build
            var message = new MqttApplicationMessageBuilder()
                .WithTopic(topic)
                .WithPayload(payload)
                .WithExactlyOnceQoS()
                .WithRetainFlag()
                .Build();

            // publish
            _mqttClient.PublishAsync(message, CancellationToken.None); // Since 3.0.5 with CancellationToken
            throw new System.NotImplementedException();
        }

        public async Task HandleConnectedAsync(MqttClientConnectedEventArgs eventArgs)
        {
            // connect mqtt
            System.Console.WriteLine("mqtt connected");
            await _mqttClient.SubscribeAsync("hku/sensor/#");
            await _mqttClient.SubscribeAsync("mq/RPi1/Sens");
            await _mqttClient.SubscribeAsync("hk_retain/hku/#");
        }

        public Task HandleDisconnectedAsync(MqttClientDisconnectedEventArgs eventArgs)
        {
            throw new System.NotImplementedException();
        }

        public async Task StartAsync(CancellationToken cancellationToken)
        {
            await _mqttClient.ConnectAsync(_options);
            if (!_mqttClient.IsConnected)
            {
                await _mqttClient.ReconnectAsync();
            }
        }

        public async Task StopAsync(CancellationToken cancellationToken)
        {
            if (cancellationToken.IsCancellationRequested)
            {
                var disconnectOption = new MqttClientDisconnectOptions
                {
                    ReasonCode = MqttClientDisconnectReason.NormalDisconnection,
                    ReasonString = "NormalDiconnection"
                };
                await _mqttClient.DisconnectAsync(disconnectOption, cancellationToken);
            }
            await _mqttClient.DisconnectAsync();
        }



    }
}
