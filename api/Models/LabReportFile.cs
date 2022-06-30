using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AirQuality.Models
{
    public class LabReportFile
    {
        public int ID { get; set; }
        public int ReportID { get; set; }
        [ForeignKey("ReportID")]
        public virtual LabReport LabReport { get; set; }
        public byte[] File { get; set; }
    }

}