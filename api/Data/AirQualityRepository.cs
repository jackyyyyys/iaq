using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

using AirQuality.Data;
using AirQuality.Models;

namespace AirQuality.Data
{
    public class AirQualityRepository : IAirQualityRepository
    {
        private readonly DataContext _context;

        public AirQualityRepository (DataContext context)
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

        public async Task<Location> GetLocation(int id)
        {
            return await _context.Locations
                .FirstOrDefaultAsync(m => m.ID == id);
        }

        public async Task<List<Location>> GetLocations()
        {
            return await _context.Locations.ToListAsync();
        }
        
        public async Task<List<User>> GetUsers()
        {
            return await _context.Users.ToListAsync();
        }

        public async Task<bool> AddSensorRecord(SensorRecord record)
        {
            await _context.SensorRecords.AddAsync(record);

            var result = await _context.SaveChangesAsync();
            if (result > 0) return true;

            return false;
        }

        public async Task<bool> AddRank(SensorRecord record)
        {
            var recordToUpdate = await _context.SensorRecords
                                           .FirstOrDefaultAsync(r => r.CreatedTime == record.CreatedTime && r.DeviceID == record.DeviceID);
            recordToUpdate.Rank = record.Rank;                                           
            try
            {
                _context.SensorRecords.Update(recordToUpdate);
                await _context.SaveChangesAsync();
                await this.SaveAllAsync();
            }
            catch(DbUpdateConcurrencyException)
            {
                Console.WriteLine("error in updating sensor_records");
                if (!SensorRecordExists(record.CreatedTime))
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

        public async Task<List<SensorRecord>> GetSensorRecords(int numOfRecords, string device_id)
        {
            return await _context.SensorRecords
                .Where(m => m.DeviceID.Equals(device_id))
                .OrderByDescending(n => n.CreatedTime)
                .Take(numOfRecords)
                .ToListAsync();
        }

        private bool SensorRecordExists(long ts)
        {
            return _context.SensorRecords.Any(record => record.CreatedTime == ts);
        }
        
    }
}

// 98F4AB38C884
// 98F4AB39DB50
// 4C11AEE82D80