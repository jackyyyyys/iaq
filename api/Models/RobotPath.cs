using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AirQuality.Models
{
    public class RobotPath
    {
        [Key]
        public int id { get; set; }
        public string path_name { get; set; }
        public List<RobotTask> RobotTasks { get; set; }
        public List<RobotPos2DJunctionPath> RobotPos2DJunctionPath { get; set; }
    }
}
