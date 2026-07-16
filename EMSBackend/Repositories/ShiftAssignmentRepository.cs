using EMSBackend.Data;
using EMSBackend.Models;
using EMSBackend.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace EMSBackend.Repositories
{
    public class ShiftAssignmentRepository :
        IShiftAssignmentRepository
    {
        private readonly AppDbContext _context;

        public ShiftAssignmentRepository(
            AppDbContext context)
        {
            _context = context;
        }

        public async Task<ShiftAssignment> CreateAsync(
            ShiftAssignment assignment)
        {
            await _context.ShiftAssignments
                .AddAsync(assignment);

            await _context.SaveChangesAsync();

            return assignment;
        }

       public async Task<List<ShiftAssignment>>
    GetAllAsync()
{
    var assignments =
        await _context
            .ShiftAssignments
            .ToListAsync();

    foreach (var item in assignments)
    {
        var employeeNames =
            await (
                from sae in _context.ShiftAssignmentEmployees
                join emp in _context.Employees
                on sae.EmployeeId equals emp.Id
                where sae.ShiftAssignmentId == item.Id
                select emp.EmployeeName
            ).ToListAsync();

        item.EmployeeNames =
            string.Join(", ", employeeNames);
    }

    return assignments;
}
    }
}