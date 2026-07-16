using EMSBackend.DTO;
using EMSBackend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace EMSBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeController : ControllerBase
    {
        private readonly IEmployeeService _service;

        public EmployeeController(
            IEmployeeService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult>
            Create(CreateEmployeeDto dto)
        {
            var id =
                await _service
                    .CreateAsync(dto);

            return Ok(new
            {
                Success = true,
                EmployeeId = id
            });
        }

        [HttpGet]
        public async Task<IActionResult>
            GetAll()
        {
            var data =
                await _service
                    .GetAllAsync();

            return Ok(data);
        }
    }
}