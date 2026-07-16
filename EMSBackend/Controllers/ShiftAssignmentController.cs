using EMSBackend.DTO;
using EMSBackend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace EMSBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ShiftAssignmentController : ControllerBase
    {
        private readonly IShiftAssignmentService _service;

        public ShiftAssignmentController(
            IShiftAssignmentService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult> Create(
            CreateShiftAssignmentDto dto)
        {
            var id =
                await _service.CreateAsync(dto);

            return Ok(new
            {
                Success = true,
                AssignmentId = id
            });
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var data =
                await _service.GetAllAsync();

            return Ok(data);
        }
    }
}