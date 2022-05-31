using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

using AirQuality.Data;
using AirQuality.Models;

namespace AirQuality.Data
{
    public class LabReportRepository : ILabReportRepository
    {
        private readonly DataContext _context;

        public LabReportRepository (DataContext context)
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

        public async Task<bool> AddLabReport(LabReport report)
        {
            await _context.LabReports.AddAsync(report);

            var result = await _context.SaveChangesAsync();
            if (result > 0) return true;

            return false;
        }

        public async Task<LabReport> GetLabReport(string report_id)
        {
            return await _context.LabReports
                .FirstOrDefaultAsync(m => m.ID.Equals(report_id));
        }

        public async Task<List<LabReport>> GetLabReports()
        {
            return await _context.LabReports
                .OrderByDescending(n => n.UpdatedTime)
                .ToListAsync();
        }

        private bool LabReportExists(int id)
        {
            return _context.LabReports.Any(e => e.ID == id);
        }

        public async Task<bool> UpdateLabReport(int id, LabReport report)
        {
            _context.Entry(report).State = EntityState.Modified;
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!LabReportExists(id))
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

        public async Task<bool> DeleteLabReport(int id)
        {
            var labReport = await _context.LabReports.FindAsync(id);
            if (labReport != null)
            {
                _context.LabReports.Remove(labReport);
                await _context.SaveChangesAsync();
                return true;
            } 
            else return false;
        }
        
    }
}