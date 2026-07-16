using EMSBackend.Models;
using EMSBackend.Repositories;

namespace EMSBackend.Services
{
    public class SeizedItemService
    {
        private readonly SeizedItemRepository _repository;

        public SeizedItemService(SeizedItemRepository repository)
        {
            _repository = repository;
        }

        public async Task AddAsync(SeizedItem item)
        {
            await _repository.AddAsync(item);
            await _repository.SaveAsync();
        }

        public async Task<List<SeizedItem>> GetByEncroachmentIdAsync(int encroachmentId)
        {
            return await _repository.GetByEncroachmentIdAsync(encroachmentId);
        }
    }
}