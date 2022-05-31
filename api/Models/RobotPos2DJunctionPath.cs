using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AirQuality.Models
{
    public class RobotPos2DJunctionPath
    {
        [Key]
        public int id { get; set; }
        public int pos2D { get; set; }
        [ForeignKey("pos2D")]
        public virtual RobotPos2D RobotPos2D { get; set; }

        public int path { get; set; }
        [ForeignKey("path")]
        public virtual RobotPath RobotPath { get; set; }

    }
}
