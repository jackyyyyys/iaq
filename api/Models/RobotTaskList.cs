using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AirQuality.Models
{
    public class RobotTaskList
    {
        [Key]
        public int id { get; set; }
        public string json { get; set; }
        public string robot_id { get; set; }
        [ForeignKey("robot_id")]
        public virtual Robot Robot { get; set; }
    }
}
