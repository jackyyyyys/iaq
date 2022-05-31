using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using AirQuality.Data;
using AirQuality.Models;

namespace AirQuality.Controllers
{    
    [Route("api/[action]")]
    [ApiController]
    public class APIController : ControllerBase
    {
        private IAirQualityRepository _repo;
        public APIController(IAirQualityRepository repo)
        {
            this._repo = repo;
        }

        // GET: api/locations
        [HttpGet]
        public IActionResult locations()
        {
            var locations = _repo.GetLocations();
            Console.WriteLine("> Retrieving locations");
            return Ok(locations.Result);
        }

        // GET: api/users
        [HttpGet]
        public IActionResult users()
        {
            var users = _repo.GetUsers();
            Console.WriteLine("> Retrieving users");
            return Ok(users.Result);
        }


        // api/sensor?device={id}
        // get newest (3 by default) records with device id
        [HttpGet]
        public IActionResult Sensor([FromQuery]string device, int rows = 3)
        {
            Console.WriteLine($"> Retrieving {rows} records of device {device}");
            var records = _repo.GetSensorRecords(rows, device);
            return Ok(records.Result);
        }

        // api/
        // [HttpGet]
        // public IActionResult AllSensor([FromQuery] int rows = 3)
        // {
        //     Console.WriteLine($">>> Retrieving {rows} records of all devices");
        //     var records = _repo.GetAllSensorRecords(rows);
        //     return Ok(records.Result);
        // }

    }
}
