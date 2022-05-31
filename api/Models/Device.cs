using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;       
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AirQuality.Models
{
    public class Device
    {
        [Key]
        public string ID { get; set; }
        //public int ID { get; set; }  
        [Display(Name="Location")]
        public int LocationID { get; set; }
        [ForeignKey("LocationID")]
        public virtual Location Location { get; set; }
        [Required]
        public string Name { get; set; }
        public string Description { get; set; }
        public List<SensorRecord> SensorRecords { get; set; }
    }
}
