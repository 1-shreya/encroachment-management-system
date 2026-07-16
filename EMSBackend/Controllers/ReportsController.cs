using EMSBackend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace EMSBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReportsController
        : ControllerBase
    {
        private readonly
            IReportsService
            _service;

        public ReportsController(
            IReportsService service)
        {
            _service = service;
        }

        [HttpGet("dashboard")]
        public async Task<IActionResult>
            GetDashboard()
        {
            var data =
                await _service
                    .GetDashboardReportAsync();

            return Ok(data);
        }
    }
}