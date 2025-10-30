using Domain.Entities;

namespace Domain.Interfaces
{
    public interface IMarketplaceImportRepository
    {
        Task<int> InsertAsync(MarketplaceImport data);
        Task<IEnumerable<MarketplaceImport>> GetAllAsync();
        Task ClearAsync();
    }
}
