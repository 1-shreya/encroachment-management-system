using EMSBackend.Models;
using EMSBackend.Repositories;

namespace EMSBackend.Services
{
    public class PaymentService
    {
        private readonly IPaymentRepository _repository;

        public PaymentService(IPaymentRepository repository)
        {
            _repository = repository;
        }

        public async Task<Payment> CreatePaymentAsync(Payment payment)
        {
            payment.PaymentDate = DateTime.UtcNow;

            return await _repository.AddPaymentAsync(payment);
        }

        public async Task<IEnumerable<Payment>> GetAllPaymentsAsync()
        {
            return await _repository.GetAllPaymentsAsync();
        }

        public async Task<Payment?> GetPaymentByIdAsync(int id)
        {
            return await _repository.GetPaymentByIdAsync(id);
        }
    }
}