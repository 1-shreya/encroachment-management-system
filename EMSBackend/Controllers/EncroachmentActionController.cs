using EMSBackend.DTO;
using EMSBackend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace EMSBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EncroachmentActionController : ControllerBase
    {
        private readonly IEncroachmentActionService _service;

        public EncroachmentActionController(
            IEncroachmentActionService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult> Create(
            CreateEncroachmentActionDto dto)
        {
            var id = await _service.CreateAsync(dto);

            return Ok(new
            {
                Success = true,
                Message = "Action Recorded Successfully",
                ActionId = id
            });
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var data = await _service.GetAllAsync();

            return Ok(data);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var data = await _service.GetByIdAsync(id);

            if (data == null)
                return NotFound();

            return Ok(data);
        }
    }
}