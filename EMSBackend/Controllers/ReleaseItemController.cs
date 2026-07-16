using EMSBackend.DTOs;
using EMSBackend.Models;
using EMSBackend.Services;
using Microsoft.AspNetCore.Mvc;

namespace EMSBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReleaseItemController : ControllerBase
    {
        private readonly ReleaseItemService _service;

        public ReleaseItemController(ReleaseItemService service)
        {
            _service = service;
        }
        [HttpPost]
        public async Task<IActionResult> Create(CreateReleaseItemDto dto)
        {
            var result =
                await _service.CreateReleaseAsync(dto.EncroachmentId);

            if (result == null)
            {
                return NotFound(new ApiResponseDto<string>
                {
                    Success = false,
                    Message = "Encroachment not found",
                    Data = null
                });
            }

            return Ok(new ApiResponseDto<ReleaseItem>
            {
                Success = true,
                Message = "Release entry created successfully",
                Data = result
            });
        }
        [HttpPut("approve/{id}")]
        public async Task<IActionResult> Approve(int id)
        {
            var result = await _service.ApproveReleaseAsync(id);

            if (result == null)
                return NotFound();

            return Ok(new ApiResponseDto<ReleaseItem>
            {
                Success = true,
                Message = "Release Request Approved",
                Data = result
            });
        }

        [HttpPut("reject/{id}")]
        public async Task<IActionResult> Reject(int id)
        {
            var result = await _service.RejectReleaseAsync(id);

            if (result == null)
                return NotFound();

            return Ok(new ApiResponseDto<ReleaseItem>
            {
                Success = true,
                Message = "Release Request Rejected",
                Data = result
            });
        }
    }
}