export const environment = {
	production: true,
    hmr: false,
    http: {
      apiUrl: 'https://sphku.com/api/',
    },
    mqtt: {
      server: 'sphku.com',
      protocol: "wss",
      port: 9002
    },
    ClientSettings: {
      Id: "d15eb020f043ba89305fdsafaf",
      UserName: "device1",
      Password: "device1HKU"
    },
    mq_url: {
      main: "hk/hong_kong/hku/hku/",
      retain: "hk_retain/hku/",
      dispenser: "mq/RPi1/Sens",
      sensor: "hku/sensor",
    },
    api_url: "https://sphku.com/api/",

}
