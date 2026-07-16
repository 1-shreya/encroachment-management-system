using EMSBackend.Data;
using EMSBackend.Models;
using EMSBackend.Repositories.Interfaces;

namespace EMSBackend.Repositories
{
    public class ShiftAssignmentEmployeeRepository :
        IShiftAssignmentEmployeeRepository
    {
        private readonly AppDbContext _context;

        public ShiftAssignmentEmployeeRepository(
            AppDbContext context)
        {
            _context = context;
        }

        public async Task AddRangeAsync(
            List<ShiftAssignmentEmployee> employees)
        {
            await _context
                .ShiftAssignmentEmployees
                .AddRangeAsync(employees);

            await _context.SaveChangesAsync();
        }
    }
}