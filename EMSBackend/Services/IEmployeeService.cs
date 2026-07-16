using EMSBackend.DTO;
using EMSBackend.Models;

namespace EMSBackend.Services.Interfaces
{
    public interface IEmployeeService
    {
        Task<long> CreateAsync(
            CreateEmployeeDto dto);

        Task<List<Employee>>
            GetAllAsync();
    }
}