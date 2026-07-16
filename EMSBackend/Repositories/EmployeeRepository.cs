using EMSBackend.Data;
using EMSBackend.Models;
using Microsoft.EntityFrameworkCore;

namespace EMSBackend.Repositories
{
    public class EmployeeRepository
        : IEmployeeRepository
    {
        private readonly AppDbContext _context;

        public EmployeeRepository(
            AppDbContext context)
        {
            _context = context;
        }

        public async Task<Employee> CreateAsync(
            Employee employee)
        {
            await _context.Employees
                .AddAsync(employee);

            await _context.SaveChangesAsync();

            return employee;
        }

        public async Task<List<Employee>>
            GetAllAsync()
        {
            return await _context.Employees
                .ToListAsync();
        }
    }
}