// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
    hmr: false,
    http: {
      apiUrl: 'http://localhost:5000/api/',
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
    api_url: "http://localhost:5000/api/",

};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
