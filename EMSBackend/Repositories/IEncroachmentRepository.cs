using EMSBackend.Models;
using Microsoft.EntityFrameworkCore;
using System.Linq;

namespace EMSBackend.Repositories
{
    public interface IEncroachmentRepository
    {
        Task<List<Encroachment>> GetAllAsync();

        Task<Encroachment?> GetByIdAsync(int id);

        Task AddAsync(Encroachment encroachment);

        void Update(Encroachment encroachment);

        void Delete(Encroachment encroachment);

        Task SaveAsync();
        Task<List<Encroachment>> SearchByCitizenNameAsync(string citizenName);
        Task<Encroachment?> SearchByAadharAsync(string aadharNumber);
        Task<Encroachment?> SearchByMobileAsync(string mobileNumber);
        Task<int> GetSeizureCountByAadharAsync(string aadharNumber);
        
    }
}