using EMSBackend.Data;
using EMSBackend.Models;
using Microsoft.AspNetCore.Mvc;
using EMSBackend.DTOs;
using EMSBackend.Services;
namespace EMSBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EncroachmentController : ControllerBase
    {

        private readonly EncroachmentService _service;

        public EncroachmentController(EncroachmentService service)
        {

            _service = service;
        }


        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            //var data = _context.Encroachments.ToList();
            var data = await _service.GetAllAsync();
            return Ok(new ApiResponseDto<List<Encroachment>>
            {
                Success = true,
                Message = "Encroachment list fetched successfully",
                Data = data
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateEncroachmentDto dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var model = new Encroachment
            {
                CitizenName = dto.CitizenName,
                ShopName = dto.ShopName,
                AadharNumber = dto.AadharNumber,
                MobileNumber = dto.MobileNumber,
                Address = dto.Address,
                SeizureCount = dto.SeizureCount,
                ActionDate = DateTime.UtcNow
            };

            await _service.CreateEncroachmentAsync(model);

            return Ok(new ApiResponseDto<Encroachment>
            {
                Success = true,
                Message = "Encroachment saved successfully",
                Data = model
            });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, CreateEncroachmentDto dto)
        {
            var existingData = await _service.GetByIdAsync(id);

            if (existingData == null)
            {
                return NotFound(new ApiResponseDto<string>
                {
                    Success = false,
                    Message = "Encroachment not found",
                    Data = null
                });
            }

            existingData.CitizenName = dto.CitizenName;
            existingData.ShopName = dto.ShopName;
            existingData.AadharNumber = dto.AadharNumber;
            existingData.MobileNumber = dto.MobileNumber;
            existingData.Address = dto.Address;
            existingData.SeizureCount = dto.SeizureCount;

            await _service.UpdateAsync(existingData);

            return Ok(new ApiResponseDto<Encroachment>
            {
                Success = true,
                Message = "Encroachment updated successfully",
                Data = existingData
            });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var data = await _service.GetByIdAsync(id);

            if (data == null)
            {
                return NotFound(new ApiResponseDto<string>
                {
                    Success = false,
                    Message = "Encroachment not found",
                    Data = null
                });
            }

            await _service.DeleteAsync(id);

            return Ok(new ApiResponseDto<string>
            {
                Success = true,
                Message = "Encroachment deleted successfully",
                Data = null
            });
        }


        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var data = await _service.GetByIdAsync(id);

            if (data == null)
            {
                return NotFound(new ApiResponseDto<string>
                {
                    Success = false,
                    Message = "Encroachment not found",
                    Data = null
                });
            }

            return Ok(new ApiResponseDto<Encroachment>
            {
                Success = true,
                Message = "Encroachment fetched successfully",
                Data = data
            });
        }

        [HttpGet("search")]
        public async Task<IActionResult> Search(string citizenName)
        {
            var data = await _service.SearchByCitizenNameAsync(citizenName);

            return Ok(new ApiResponseDto<List<Encroachment>>
            {
                Success = true,
                Message = "Search completed",
                Data = data
            });
        }

        [HttpGet("search-by-aadhar")]
        public async Task<IActionResult> SearchByAadhar(string aadharNumber)
        {
            var data = await _service.SearchByAadharAsync(aadharNumber);

            if (data == null)
            {
                return NotFound(new ApiResponseDto<string>
                {
                    Success = false,
                    Message = "Record not found",
                    Data = null
                });
            }

            return Ok(new ApiResponseDto<Encroachment>
            {
                Success = true,
                Message = "Record found",
                Data = data
            });
        }
        [HttpGet("search-by-mobile")]
        public async Task<IActionResult> SearchByMobile(string mobileNumber)
        {
            var data = await _service.SearchByMobileAsync(mobileNumber);

            if (data == null)
            {
                return NotFound(new ApiResponseDto<string>
                {
                    Success = false,
                    Message = "Record not found",
                    Data = null
                });
            }

            return Ok(new ApiResponseDto<Encroachment>
            {
                Success = true,
                Message = "Record found",
                Data = data
            });
        }
        [HttpPatch("{id}/status")]
        public async Task<IActionResult> UpdateStatus(
            int id,
            UpdateStatusDto dto)
        {
            var result =
                await _service.UpdateStatusAsync(id, dto.Status);

            if (!result)
            {
                return NotFound(new ApiResponseDto<string>
                {
                    Success = false,
                    Message = "Encroachment not found",
                    Data = null
                });
            }

            return Ok(new ApiResponseDto<string>
            {
                Success = true,
                Message = "Status updated successfully",
                Data = null
            });
        }

        [HttpGet("repeat-offender")]
        public async Task<IActionResult> RepeatOffender(string aadharNumber)
        {
            var count = await _service.GetSeizureCountByAadharAsync(aadharNumber);

            return Ok(new ApiResponseDto<int>
            {
                Success = true,
                Message = "Repeat offender count fetched successfully",
                Data = count
            });
        }
        [HttpGet("dashboard")]
        public async Task<IActionResult> GetDashboard()
        {
            var data = await _service.GetDashboardAsync();

            return Ok(new
            {
                success = true,
                data
            });
        }
    }
}