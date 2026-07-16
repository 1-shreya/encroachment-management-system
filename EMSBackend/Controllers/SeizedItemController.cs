using EMSBackend.DTOs;
using EMSBackend.Models;
using EMSBackend.Services;
using Microsoft.AspNetCore.Mvc;

namespace EMSBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SeizedItemController : ControllerBase
    {
        private readonly SeizedItemService _service;

        public SeizedItemController(SeizedItemService service)
        {
            _service = service;
        }


        [HttpPost]
        public async Task<IActionResult> Create(CreateSeizedItemDto dto)
        {
            var item = new SeizedItem
            {
                ItemName = dto.ItemName,
                ImagePath = dto.ImagePath,
                Remark = dto.Remark,
                EncroachmentId = dto.EncroachmentId
            };

            await _service.AddAsync(item);

            return Ok(new ApiResponseDto<SeizedItem>
            {
                Success = true,
                Message = "Seized Item Added Successfully",
                Data = item
            });

        }

        [HttpGet("encroachment/{encroachmentId}")]
        public async Task<IActionResult> GetByEncroachmentId(int encroachmentId)
        {
            var data = await _service.GetByEncroachmentIdAsync(encroachmentId);

            return Ok(new ApiResponseDto<List<SeizedItem>>
            {
                Success = true,
                Message = "Seized items fetched successfully",
                Data = data
            });
        }
    }
}