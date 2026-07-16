using EMSBackend.Models;
using EMSBackend.Services;
using Microsoft.AspNetCore.Mvc;

namespace EMSBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PaymentController : ControllerBase
    {
        private readonly PaymentService _service;

        public PaymentController(PaymentService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult> CreatePayment(Payment payment)
        {
            var result = await _service.CreatePaymentAsync(payment);

            return Ok(new
            {
                success = true,
                message = "Payment created successfully",
                data = result
            });
        }

        [HttpGet]
        public async Task<IActionResult> GetAllPayments()
        {
            var result = await _service.GetAllPaymentsAsync();

            return Ok(new
            {
                success = true,
                data = result
            });
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetPaymentById(int id)
        {
            var result = await _service.GetPaymentByIdAsync(id);

            if (result == null)
            {
                return NotFound(new
                {
                    success = false,
                    message = "Payment not found"
                });
            }

            return Ok(new
            {
                success = true,
                data = result
            });
        }
    }
}