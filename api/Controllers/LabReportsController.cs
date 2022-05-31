using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AirQuality.Data;
using AirQuality.Models;

namespace AirQuality.Controllers

// NEW CONTROLLER W/ REPO
{
    [Route("api/[action]")]
    [ApiController]
    public class LabReportsController : ControllerBase
    {
        private ILabReportRepository _repo;
        public LabReportsController(ILabReportRepository repo)
        {
            this._repo = repo;
        }

        // GET: api/LabReports
        [HttpGet]
        public IActionResult GetLabReports()
        {
            var reports = _repo.GetLabReports();
            Console.WriteLine("> Retrieving reports");
            return Ok(reports.Result);
        }

        // GET: api/LabReports/5
        [HttpGet("{id}")]
        public IActionResult GetLabReport([FromQuery]string id)
        {
            var report = _repo.GetLabReport(id);
            return Ok(report.Result);
        }

        // PUT: api/LabReports/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public IActionResult PutLabReport(int id, LabReport labReport)
        {
            Console.WriteLine("id: ", id);
            Console.WriteLine("report.ID: ", labReport.ID);
            if (id != labReport.ID)
            {
                return BadRequest(); 
            }
            else
            {
                var result = _repo.UpdateLabReport(id, labReport).Result;
                if (result)
                {
                    Console.WriteLine("< Updated LabReport", labReport);
                    return NoContent();
                }
                else
                {
                    return NotFound();
                }
            }
        }

        // POST: api/LabReports
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public IActionResult PostLabReport(LabReport labReport)
        {
            Console.WriteLine("< Added new LabReport", labReport);
            _repo.AddLabReport(labReport);

            return CreatedAtAction("GetLabReport", new { id = labReport.ID }, labReport);
        }


        // DELETE: api/LabReports/5
        [HttpDelete("{id}")]
        public IActionResult DeleteLabReport(int id)
        {
            var deleted = _repo.DeleteLabReport(id).Result;
            if (deleted)
            {
                Console.WriteLine("Deleted Report ", id);
                return NoContent();
            }
            else
            {
                Console.WriteLine("Couldn't find Report ", id);
                return NotFound();
            }
        }
    }
}