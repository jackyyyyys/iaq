using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AirQuality.Models
{
    public class RobotBaseMqStatus
    {
        [Key]
        public int id { get; set; }
        public string robot_id { get; set; }
        [ForeignKey("robot_id")]
        public virtual Robot Robot { get; set; }
        public float battery_percentage { get; set; }
        public bool is_localization_enabled { get; set; }
        public bool is_dc_in { get; set; }
        public bool is_charging { get; set; }
        public float board_temperature { get; set; }
        public float localization_quality { get; set; }
        public bool is_map_building_enabled { get; set; }
        public long CreatedTime { get; set; }
    }
}
