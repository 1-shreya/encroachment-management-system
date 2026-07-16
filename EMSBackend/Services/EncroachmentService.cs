using EMSBackend.Models;
using EMSBackend.Repositories;

namespace EMSBackend.Services
{
    public class EncroachmentService
    {
        private readonly EncroachmentRepository _repository;

        public EncroachmentService(EncroachmentRepository repository)
        {
            _repository = repository;
        }

        public decimal CalculateFine(int seizureCount)
        {
            if (seizureCount == 1)
            {
                return 500;
            }
            else if (seizureCount == 2)
            {
                return 1000;
            }

            return 5000;
        }

        public async Task CreateEncroachmentAsync(Encroachment model)
        {
            model.FineAmount = CalculateFine(model.SeizureCount);

            await _repository.AddAsync(model);
            await _repository.SaveAsync();

            model.ApplicationNumber = $"APP-{DateTime.Now.Year}-{model.Id:D4}";

            _repository.Update(model);

            await _repository.SaveAsync();
        }

        public async Task<List<Encroachment>> GetAllAsync()
        {
            return await _repository.GetAllAsync();
        }

        public async Task<Encroachment?> GetByIdAsync(int id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task UpdateAsync(Encroachment model)
        {
            model.FineAmount = CalculateFine(model.SeizureCount);

            _repository.Update(model);

            await _repository.SaveAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var data = await _repository.GetByIdAsync(id);

            if (data != null)
            {
                _repository.Delete(data);

                await _repository.SaveAsync();
            }
        }

        public async Task<List<Encroachment>> SearchByCitizenNameAsync(string citizenName)
        {
            return await _repository.SearchByCitizenNameAsync(citizenName);
        }
 

        public async Task<Encroachment?> SearchByAadharAsync(string aadharNumber)
        {
            return await _repository.SearchByAadharAsync(aadharNumber);
        }
        public async Task<Encroachment?> SearchByMobileAsync(string mobileNumber)
        {
            return await _repository.SearchByMobileAsync(mobileNumber);
        }
        public async Task<bool> UpdateStatusAsync(int id, string status)
        {
            var data = await _repository.GetByIdAsync(id);

            if (data == null)
                return false;

            data.Status = status;

            _repository.Update(data);

            await _repository.SaveAsync();

            return true;
        }

        public async Task<int> GetSeizureCountByAadharAsync(string aadharNumber)
        {
            return await _repository.GetSeizureCountByAadharAsync(aadharNumber);
        }

        public async Task<object> GetDashboardAsync()
        {
            return new
            {
                TotalEncroachments = await _repository.GetTotalEncroachmentsAsync(),
                PendingCases = await _repository.GetPendingCasesAsync(),
                ApprovedCases = await _repository.GetApprovedCasesAsync(),
                ReleasedCases = await _repository.GetReleasedCasesAsync(),
                ClosedCases = await _repository.GetClosedCasesAsync(),

                TotalReleaseRequests = await _repository.GetTotalReleaseRequestsAsync(),
                PendingReleases = await _repository.GetPendingReleasesAsync(),
                ReleasedItems = await _repository.GetReleasedItemsAsync(),

                TotalFineCollected = await _repository.GetTotalFineCollectedAsync()
            };
        }
    }
}