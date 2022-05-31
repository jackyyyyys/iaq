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
    public class RobotsController : ControllerBase
    {
        private IRobotRepository _repo;
        public RobotsController(IRobotRepository repo)
        {
            this._repo = repo;
        }

        // GET: api/robots
        [HttpGet]
        public IActionResult robots()
        {
            var robots = _repo.GetRobots();
            Console.WriteLine("> Retrieving robots");
            return Ok(robots.Result);
        }

        [HttpGet("{robot_id}")]
        public IActionResult robotStatus(string robot_id) 
        {
            Console.WriteLine($"> Retrieving RobotAllLatestData of robot {robot_id}");
            RobotBaseMqStatus baseStatus = _repo.GetRobotBaseMqStatus(robot_id).Result;
            var dispenserStatuses = _repo.GetRobotDispenserMqStatus(robot_id).Result;
            RobotAllLatestData data = new RobotAllLatestData
            {
                robot_id = robot_id,
                D_WaterHigh = dispenserStatuses[0].val,
                D_WaterLow = dispenserStatuses[1].val,
                D_BattVoltage = dispenserStatuses[2].val,
                battery_percentage = baseStatus.battery_percentage,
                is_localization_enabled = baseStatus.is_localization_enabled,
                is_dc_in = baseStatus.is_dc_in,
                is_charging = baseStatus.is_charging,
                board_temperature = baseStatus.board_temperature,
                localization_quality = baseStatus.localization_quality,
                is_map_building_enabled = baseStatus.is_map_building_enabled
            };
            // repo get dispense + base newest record -> make combined json
            return Ok(data);
        }

        // GET: api/robotDestinations
        [HttpGet]
        public IActionResult robotDestinations()
        {
            var destinations = _repo.GetRobotDestinations();
            Console.WriteLine("> Retrieving robot_destinations");
            return Ok(destinations.Result);
        }

        // // GET: api/robotPaths
        // [HttpGet]
        // public IActionResult robotPaths()
        // {
        //     var paths = _repo.GetRobotPaths();
        //     Console.WriteLine("> Retrieving robot_paths");
        //     return Ok(paths.Result);
        // }

        // GET: api/robotTaskList/1
        [HttpGet("{robot_id}")]
        public IActionResult robotTaskList(string robot_id)
        {
            var taskList = _repo.GetRobotTaskList(robot_id);
            Console.WriteLine("> Retrieving task list of Robot ", robot_id);
            return Ok(taskList.Result);
        }

        // POST: api/robotTaskList
        // [HttpPost]
        // public IActionResult robotTaskList(RobotTaskList list)
        // {
        //     _repo.AddorUpdateRobotTaskList(list);
        //     Console.WriteLine("< Updated ", list);

        //     return CreatedAtAction("GetLabReport", new { id = list.robot_id }, list);
        // }

        // // PUT: api/robotTaskList
        // [HttpPut("{id}")]
        // public IActionResult robotTaskList(int id, RobotTaskList list)
        // {
        //     Console.WriteLine("id: ", id);
        //     Console.WriteLine("robotTaskList.ID: ", list.id);
        //     if (id != list.id)
        //     {
        //         return BadRequest(); 
        //     }
        //     else
        //     {
        //         var result = _repo.AddorUpdateRobotTaskList(list).Result;
        //         if (result)
        //         {
        //             Console.WriteLine("< Updated RobotTaskList ", list.id);
        //             return NoContent();
        //         }
        //         else
        //         {
        //             return NotFound();
        //         }
        //     }
        // }
        
        // GET: api/robotTasks/2
        [HttpGet("{robot_id}")]
        public IActionResult robotTasks(string robot_id)
        {
            var tasks = _repo.GetRobotTasks(robot_id);
            Console.WriteLine("> Retrieving tasks of Robot ", robot_id);
            return Ok(tasks.Result);
        }

        // PUT: api/RobotTask/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public IActionResult putRobotTask(int id, RobotTask robotTask)
        {
            Console.WriteLine("id: ", id);
            Console.WriteLine("robotTask.ID: ", robotTask.id);
            if (id != robotTask.id)
            {
                return BadRequest(); 
            }
            else
            {
                var result = _repo.UpdateRobotTask(id, robotTask).Result;
                if (result)
                {
                    Console.WriteLine("< Updated RobotTask ", robotTask.id);
                    return NoContent();
                }
                else
                {
                    return NotFound();
                }
            }
        }

        // DELETE: api/RobotTask/5
        [HttpDelete("{id}")]
        public IActionResult deleteRobotTask(int id)
        {
            var deleted = _repo.DeleteRobotTask(id).Result;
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