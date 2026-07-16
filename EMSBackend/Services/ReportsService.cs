using EMSBackend.DTO;
using EMSBackend.Repositories;
using EMSBackend.Services.Interfaces;

namespace EMSBackend.Services
{
    public class ReportsService
        : IReportsService
    {
        private readonly
            IReportsRepository
            _repository;

        public ReportsService(
            IReportsRepository repository)
        {
            _repository = repository;
        }

        public async Task<DashboardReportDto>
            GetDashboardReportAsync()
        {
            return await _repository
                .GetDashboardReportAsync();
        }
    }
}