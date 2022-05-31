using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AirQuality.Models
{
    public class RobotDispenserMqStatus
    {
        [Key]
        public int id { get; set; }
        public string robot_id { get; set; }
        [ForeignKey("robot_id")]
        public virtual Robot Robot { get; set; }
        public string cmd { get; set; }
        public float val { get; set; }
        public long CreatedTime { get; set; }
    }
}
