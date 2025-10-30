using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services
{
    public class MarketplaceImportService
    {
        private readonly IMarketplaceImportRepository _repo;

        public MarketplaceImportService(IMarketplaceImportRepository repo)
        {
            _repo = repo;
        }

        // Recebe um agregado (TOTAL) e salva
        public async Task<int> ReceiveTotalAsync(decimal totalSales, decimal totalFees, decimal netRevenue, DateTime receivedAt)
        {
            var entity = new MarketplaceImport
            {
                MarketplaceName = "TOTAL",
                TotalSales = (double)totalSales,
                TotalFees = (double)totalFees,
                NetRevenue = (double)netRevenue,
                ImportDate = receivedAt
            };

            return await _repo.InsertAsync(entity);
        }

        public Task<IEnumerable<MarketplaceImport>> GetAllAsync() => _repo.GetAllAsync();
        public Task ClearAsync() => _repo.ClearAsync();
    }
}
