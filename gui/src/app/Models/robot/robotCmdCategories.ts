export const RobotControlCategories = {
  all_off: {
    cmd: 20,
    details: "Switch-Off all relays"
  },
  scene1: {
    cmd: 21,
    details: "Scene1 : only-Switch-On Relay00 Relay01 Relay02"
  },
  scene2: {
    cmd: 22,
    details: "Scene2 : only-Switch-On Relay02 Relay03(48V fan)"
  },
}

export const RobotMessageCmdCategories = [
  "WaterLow",
  "WaterHigh",
  "BattVoltage",
]
