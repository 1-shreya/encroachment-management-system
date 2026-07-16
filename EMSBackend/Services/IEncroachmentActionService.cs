using EMSBackend.DTO;

namespace EMSBackend.Services.Interfaces
{
    public interface IEncroachmentActionService
    {
        Task<long> CreateAsync(CreateEncroachmentActionDto dto);

        Task<List<EncroachmentAction>> GetAllAsync();

        Task<EncroachmentAction?> GetByIdAsync(long id);
    }
}