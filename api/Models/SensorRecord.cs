using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AirQuality.Models
{
    public class SensorRecord
    {
        public int ID { get; set; }
        
        [Display(Name ="Device")]
        public string DeviceID { get; set; }

        [ForeignKey("DeviceID")]
        public virtual Device Device { get; set; }

        [Display(Name ="Alert Code")]
        [Range(0, 5)]
        public int Alert { get; set; }

        [Display(Name = "PM 2.5 Index (ug/m^3")]
        [Range(0, 1000)]
        public int PM25 { get; set; }

        [Display(Name ="Temperature ('C)")]
        [Range(-20, 70)]
        public float Temperature { get; set; }

        [Display(Name = "Relative Humidity (%)")] 
        [Range(0, 95)]
        public float RHumidity { get; set; }

        [Display(Name = "VOC Level")]
        [Range(0, 3)]
        public int VOC { get; set; }

        [Display(Name = "CO2 Index (ppm)")]
        [Range(0, 5000)]
        public int CO2 { get; set; }

        [Display(Name = "Rank")]
        [Range(0, 5)]
        public int? Rank { get; set; } = null!;

        [Display(Name = "Created Time")]
        public long CreatedTime { get; set; }
    }
}
