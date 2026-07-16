using EMSBackend.DTO;
using EMSBackend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace EMSBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ApprovalController : ControllerBase
    {
        private readonly IApprovalService _service;

        public ApprovalController(
            IApprovalService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult> Create(
            ApprovalDto dto)
        {
            var id =
                await _service
                    .CreateAsync(dto);

            return Ok(new
            {
                Success = true,
                ApprovalId = id
            });
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var data =
                await _service
                    .GetAllAsync();

            return Ok(data);
        }

        [HttpPut("{id}")]
public async Task<IActionResult>
UpdateStatus(
    long id,
    UpdateApprovalDto dto)
{
    await _service
        .UpdateStatusAsync(
            id,
            dto);

    return Ok(new
    {
        Success = true,
        Message = "Status Updated"
    });
}
    }
}