using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

using AirQuality.Data;
using AirQuality.Models;

namespace AirQuality.Data
{
    public class RobotRepository : IRobotRepository
    {
        private readonly DataContext _context;

        public RobotRepository (DataContext context)
        {
            _context = context;
        }
        public void Add<T>(T entity) where T : class
        {
            _context.Add(entity);
        }

        public void Delete<T>(T entity) where T : class
        {
            _context.Remove(entity);
        }

        public async Task<bool> SaveAllAsync()
        {
            return await _context.SaveChangesAsync() > 0;
        }

        //
        public async Task<List<Robot>> GetRobots()
        {
            return await _context.Robots
                .OrderByDescending(n => n.id)
                .ToListAsync();
        }

        public async Task<RobotBaseMqStatus> GetRobotBaseMqStatus(string robot_id)
        {
            return await _context.RobotBaseMqStatuss
            .OrderByDescending(p => p.CreatedTime)
            .FirstOrDefaultAsync();
        }
        public async Task<List<RobotDispenserMqStatus>> GetRobotDispenserMqStatus(string robot_id)
        {
            var calls = new List<RobotDispenserMqStatus>();

            var high = _context.RobotDispenserMqStatus
                        .Where(s => s.robot_id == robot_id && s.cmd == "WaterHigh")
                        .OrderBy(s => s.CreatedTime)
                        .AsEnumerable()
                        .FirstOrDefault();
            
            calls.Add(high);

            var low = _context.RobotDispenserMqStatus
                        .Where(s => s.robot_id == robot_id && s.cmd == "WaterLow")
                        .OrderBy(s => s.CreatedTime)
                        .AsEnumerable()
                        .FirstOrDefault();

            calls.Add(low);

            var battery = _context.RobotDispenserMqStatus
                        .Where(s => s.robot_id == robot_id && s.cmd == "BattVoltage")
                        .OrderBy(s => s.CreatedTime)
                        .AsEnumerable()
                        .FirstOrDefault();

            calls.Add(battery);

            return await Task.FromResult(calls);
        }
        public async Task<List<RobotDestination>> GetRobotDestinations()
        {
            return await _context.RobotDestinations
                .OrderByDescending(n => n.id)
                .ToListAsync();
        }

        public async Task<bool> AddorUpdateRobotTaskList(RobotTaskList list)
        {
            if(RobotTaskListExists(list.robot_id))
            {
                var listToUpdate = await _context.RobotTaskLists
                                            .FirstOrDefaultAsync(l => l.robot_id == list.robot_id);
                listToUpdate.json = list.json;
                try
                {
                    _context.RobotTaskLists.Update(listToUpdate);
                    await _context.SaveChangesAsync();
                    await this.SaveAllAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    Console.WriteLine("error in updating task_list");
                    if (!RobotTaskListExists(list.robot_id))
                    {
                        return false;
                    }
                    else
                    {
                        throw;
                    }
                }
                return true;

            } else {
                Console.WriteLine("not exist");
                await _context.RobotTaskLists.AddAsync(list);

                var result = await _context.SaveChangesAsync();
                if (result > 0) return true;

                return false;
            }
        }
        public async Task<List<RobotPath>> GetRobotPaths()
        {
            return await _context.RobotPaths
                .OrderByDescending(n => n.id)
                .ToListAsync();
        }


        public async Task<RobotTaskList> GetRobotTaskList(string robot_id)
        {
            return await _context.RobotTaskLists
                .Where(l => l.robot_id == robot_id)
                .FirstOrDefaultAsync();
        }

        public async Task<bool> UpdateRobotTaskList(string robot_id, RobotTaskList list)
        {
            _context.Entry(list).State = EntityState.Modified;
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!RobotTaskListExists(robot_id))
                {
                    return false;
                }
                else
                {
                    throw;
                }
            }

            return true;
        }

        public async Task<bool> AddRobotDispenserMqStatus(RobotDispenserMqStatus status)
        {
            await _context.RobotDispenserMqStatus.AddAsync(status);

            var result = await _context.SaveChangesAsync();
            if (result > 0) return true;

            return false;
        }
        public async Task<bool> AddRobotBaseMqStatus(RobotBaseMqStatus status)
        {
            await _context.RobotBaseMqStatuss.AddAsync(status);

            var result = await _context.SaveChangesAsync();
            if (result > 0) return true;

            return false;
        }

        public async Task<bool> CreateRobotTask(RobotTask robotTask)
        {
            await _context.RobotTasks.AddAsync(robotTask);

            var result = await _context.SaveChangesAsync();
            if (result > 0) return true;

            return false;
        }


        public async Task<List<RobotTask>> GetRobotTasks(string robot_id)
        {
            return await _context.RobotTasks
                .Where(t => t.robot_id == robot_id)
                .ToListAsync();
        }

        public async Task<bool> UpdateRobotTask(int id, RobotTask robotTask)
        {
            _context.Entry(robotTask).State = EntityState.Modified;
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!RobotTaskExists(id))
                {
                    return false;
                }
                else
                {
                    throw;
                }
            }

            return true;
        }

        public async Task<bool> DeleteRobotTask(int id)
        {
            var RobotTask = await _context.RobotTasks.FindAsync(id);
            if (RobotTask != null)
            {
                _context.RobotTasks.Remove(RobotTask);
                await _context.SaveChangesAsync();
                return true;
            } 
            else return false;
        }

        private bool RobotTaskListExists(string robot_id)
        {
            return _context.RobotTaskLists.Any(list => list.robot_id == robot_id);
        }

        private bool RobotTaskExists(int id)
        {
            return _context.RobotTasks.Any(e => e.id == id);
        }
        
    }
}