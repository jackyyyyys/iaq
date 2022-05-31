using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AirQuality.Models
{
    public class RobotDestination
    {
        [Key]
        public int id { get; set; }
        public float x { get; set; }
        public float y { get; set; }
        public string destination { get; set; }
        public string name { get; set; }
        public List<RobotPos2D> RobotPos2Ds { get; set; }
    }
}
