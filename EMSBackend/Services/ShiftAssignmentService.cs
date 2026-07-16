using EMSBackend.DTO;
using EMSBackend.Models;
using EMSBackend.Repositories.Interfaces;
using EMSBackend.Services.Interfaces;

namespace EMSBackend.Services
{
    public class ShiftAssignmentService :
        IShiftAssignmentService
    {

        private readonly IShiftAssignmentEmployeeRepository _employeeRepository;
        private readonly IShiftAssignmentRepository _repository;


        // public ShiftAssignmentService(
        //     IShiftAssignmentRepository repository, IShiftAssignmentEmployeeRepository employeeRepository)
        // {
        //     _repository = repository;
        // }
        public ShiftAssignmentService(IShiftAssignmentRepository repository, IShiftAssignmentEmployeeRepository employeeRepository)
        {
            _repository = repository;
            _employeeRepository = employeeRepository;
        }

        public async Task<long> CreateAsync(
        CreateShiftAssignmentDto dto)
        {
            var assignment =
                new ShiftAssignment
                {
                    ShiftId = dto.ShiftId,
                    Route = dto.Route,
                    AssignmentDate =
                        DateTime.UtcNow,
                    Status = "Assigned"
                };

            var result =
                await _repository
                    .CreateAsync(
                        assignment);
            Console.WriteLine(
                $"Officer Count = {dto.OfficerIds.Count}");

            foreach (var id in dto.OfficerIds)
            {
                Console.WriteLine(
                    $"Employee Id = {id}");
            }
            var employees =
                dto.OfficerIds
                .Select(x =>
                    new ShiftAssignmentEmployee
                    {
                        ShiftAssignmentId =
                            result.Id,

                        EmployeeId = x
                    })
                .ToList();

            await _employeeRepository
                .AddRangeAsync(
                    employees);

            return result.Id;
        }
        public async Task<List<ShiftAssignment>>
            GetAllAsync()
        {
            return await _repository
                .GetAllAsync();
        }
    }
}