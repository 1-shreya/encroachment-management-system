using EMSBackend.Data;
using EMSBackend.Models;
using EMSBackend.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace EMSBackend.Repositories
{
    public class ShiftRepository : IShiftRepository
    {
        private readonly AppDbContext _context;

        public ShiftRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<ShiftMaster> CreateShiftAsync(ShiftMaster shift)
        {
            await _context.ShiftMasters.AddAsync(shift);
            await _context.SaveChangesAsync();
            return shift;
        }

        public async Task AddOfficerMappingsAsync(List<ShiftOfficerMapping> officers)
        {
            await _context.ShiftOfficerMappings.AddRangeAsync(officers);
            await _context.SaveChangesAsync();
        }

        public async Task AddVehicleMappingsAsync(List<ShiftVehicleMapping> vehicles)
        {
            await _context.ShiftVehicleMappings.AddRangeAsync(vehicles);
            await _context.SaveChangesAsync();
        }

        public async Task<List<ShiftMaster>> GetAllShiftsAsync()
        {
            return await _context.ShiftMasters.ToListAsync();
        }

        public async Task<ShiftMaster?> GetShiftByIdAsync(long id)
        {
            return await _context.ShiftMasters
                .FirstOrDefaultAsync(x => x.Id == id);
        }
    }
}