using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AirQuality.Models
{
    public class LabReport
    {
        public int ID { get; set; }
        public int LocationID { get; set; }
        [ForeignKey("LocationID")]
        public virtual Location Location { get; set; }
        public int UserID { get; set; } 
        [ForeignKey("UserID")]
        public virtual User User { get; set; }
        public string Name { get; set; }
        public string Remarks { get; set; }
        public float BacteriaCount { get; set; }    
        public float MoldCount { get; set; }    
        public long ReportTime { get; set; }
        public long UpdatedTime { get; set; }
    }

}