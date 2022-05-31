using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AirQuality.Models
{
    public class RobotPos2D
    {
        [Key]
        public int id { get; set; }
        public int destination_id { get; set; }
        [ForeignKey("destination_id")]
        public virtual RobotDestination RobotDestination { get; set; }
        public float stay_time { get; set;  }
        public int disinfection { get; set; }
        public List<RobotPos2DJunctionPath> RobotPos2DJunctionPath { get; set; }
    }
}
