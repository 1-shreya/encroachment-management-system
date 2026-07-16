using EMSBackend.Models;
using EMSBackend.Repositories;

namespace EMSBackend.Services
{
    public class ReleaseItemService
    {
        private readonly ReleaseItemRepository _releaseRepository;
        private readonly EncroachmentRepository _encroachmentRepository;
        private readonly IPaymentRepository _paymentRepository;


        public ReleaseItemService(
            ReleaseItemRepository releaseRepository,
            EncroachmentRepository encroachmentRepository,
            IPaymentRepository paymentRepository)

        {
            _releaseRepository = releaseRepository;
            _encroachmentRepository = encroachmentRepository;
            _paymentRepository = paymentRepository;
        }


        public async Task<ReleaseItem?> CreateReleaseAsync(int encroachmentId)
        {
            var encroachment =
                await _encroachmentRepository.GetByIdAsync(encroachmentId);

            if (encroachment == null)
                return null;

            decimal fee = encroachment.SeizureCount switch
            {
                1 => 500,
                2 => 1000,
                _ => 5000
            };

            var releaseItem = new ReleaseItem
            {
                EncroachmentId = encroachment.Id,
                ApplicationNumber = encroachment.ApplicationNumber,
                Fees = fee,
                ReleaseDate = DateTime.UtcNow,
                ReleaseStatus = "Pending"
            };

            await _releaseRepository.AddAsync(releaseItem);
            await _releaseRepository.SaveAsync();

            return releaseItem;
        }
        public async Task<ReleaseItem?> ApproveReleaseAsync(int id)
        {
            var item = await _releaseRepository.GetByIdAsync(id);

            if (item == null)
                return null;

            var payment = await _paymentRepository
                .GetByEncroachmentIdAsync(item.EncroachmentId);

            if (payment == null)
                throw new Exception("Payment not found for this encroachment");

            item.ReleaseStatus = "Approved";

            await _releaseRepository.SaveAsync();

            return item;
        }
        public async Task<ReleaseItem?> RejectReleaseAsync(int id)
        {
            var item = await _releaseRepository.GetByIdAsync(id);

            if (item == null)
                return null;

            item.ReleaseStatus = "Rejected";

            await _releaseRepository.SaveAsync();

            return item;
        }

    }
}