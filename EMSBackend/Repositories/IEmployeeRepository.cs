using EMSBackend.Models;

namespace EMSBackend.Repositories
{
    public interface IEmployeeRepository
    {
        Task<Employee> CreateAsync(
            Employee employee);

        Task<List<Employee>>
            GetAllAsync();
    }
}