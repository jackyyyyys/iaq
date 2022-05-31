using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AirQuality.Models
{
    public class RobotTask
    {
        [Key]
        public int id { get; set; }
        public string cron_expression { get; set; }
        public int repeat_count { get; set; }
        public string robot_id { get; set; }
        [ForeignKey("robot_id")]
        public virtual Robot Robot { get; set; }
        public int path { get; set; }
        [ForeignKey("path")]
        public virtual RobotPath RobotPath { get; set; }
    }
}
