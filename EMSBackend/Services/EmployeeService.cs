using EMSBackend.DTO;
using EMSBackend.Models;
using EMSBackend.Repositories;
using EMSBackend.Services.Interfaces;

namespace EMSBackend.Services
{
    public class EmployeeService
        : IEmployeeService
    {
        private readonly
            IEmployeeRepository
            _repository;

        public EmployeeService(
            IEmployeeRepository repository)
        {
            _repository = repository;
        }

        public async Task<long>
            CreateAsync(
            CreateEmployeeDto dto)
        {
            var employee =
                new Employee
                {
                    EmployeeCode =
                        dto.EmployeeCode,

                    EmployeeName =
                        dto.EmployeeName,

                    MobileNo =
                        dto.MobileNo,

                    Designation =
                        dto.Designation,

                    Department =
                        dto.Department
                };

            var result =
                await _repository
                    .CreateAsync(employee);

            return result.Id;
        }

        public async Task<List<Employee>>
            GetAllAsync()
        {
            return await _repository
                .GetAllAsync();
        }
    }
}