using EMSBackend.DTOs;
using EMSBackend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace EMSBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ShiftController : ControllerBase
    {
        private readonly IShiftService _shiftService;

        public ShiftController(IShiftService shiftService)
        {
            _shiftService = shiftService;
        }

        [HttpPost]
        public async Task<IActionResult> CreateShift(CreateShiftDto dto)
        {
            var id = await _shiftService.CreateShiftAsync(dto);

            return Ok(new
            {
                Success = true,
                Message = "Shift Created Successfully",
                ShiftId = id
            });
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var data = await _shiftService.GetAllShiftsAsync();

            return Ok(data);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var data = await _shiftService.GetShiftByIdAsync(id);

            if (data == null)
                return NotFound();

            return Ok(data);
        }
    }
}