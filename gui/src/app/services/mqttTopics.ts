export const mqttTopoics = {
    sensor_status: {
      category: "sensor",
      route: "hku/sensor/<sensor_id>/data",
      mode: "subscribe",
      message: {
          CO2: 531,
          VOC: 1,
          RH: 59.8,
          TEM: 24.5,
          PM25: 436,
          ALM: 0,
          TIME: 1637832793
      }
    },

    robot_base_status: {
      category: "robot",
      name: "robot_status",
      route: "hk/hong_kong/hku/hku/<robot_sn>/robot_status",
      mode: "subscribe",
      message: {
          battery_percentage: 75,
          board_temperature: 30,
          localization_quality: 88,
          is_localization_enabled: true,
          is_dc_in: false,
          is_charging: false,
          is_map_building_enabled: false
      }
    },

    robot_dispenser_status: {
      category: "robot",
      route: "mq/RPi1/Sens",
      mode: "subscribe",
      message: {
        RId: 2,
        cmd: "WaterLow",
        val: 1
      }
    },

    robot_destinations: {
      category: "robot",
      route: "hk/hong_kong/hku/hku/<robot_sn>/dest_list",
      mode: "subscribe",
      message: {
        pos2D: [
          {
            y: -0.00001774319790204272,
            x: -0.004544927487188758,
            destination: "Outside office2"
          },
          {
            y: -0.00001774319790204272,
            x: -0.004544927487188758,
            destination: "point2"
          },
        ]
      }
    },

    robot_movement: {
      category: "robot",
      route: "hk/hong_kong/hku/hku/<robot_sn>/movement",
      mode: "publish",
      message: {
        duration: 4, // loop count of period 0.1 s
        velocity: {
          linear: {
            y: 0, // Not in use
            x: 0, // Range: [0,?]
            z: 0 // Not in use
          },
          angular: {
            y: 0, // Not in use
            x: 0, // Not in use
            z: 0 // Unit: radian
          }
        }
      }
    },

    robot_disinfection_switch: {
      category: "robot",
      route: "hk/hong_kong/hku/hku/<robot_sn>/disinfection",
      mode: "publish",
      message: {
          disinfection: 1 // 0, 1, 2
      }
    },

    robot_goto_destination: {
      category: "robot",
      route: "hk/hong_kong/hku/hku/<robot_sn>/go_dest",
      mode: "publish",
      message: {
        destination : "<destination_name>"
      }
    },

    robot_task_list: {
      category: "robot",
      route: "hk_retain/hong_kong/hku/hku/<robot_sn>/task_list",
      mode: "subscribe",
      message: {
        task_list: [
          {
            cron_expression: "0 0 1 * *",
            repeat_count: 1,
            path: "4bf04485"
          }
        ]
      }
    }

}
