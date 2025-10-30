using Domain.Entities;

namespace Domain.Interfaces
{
    public interface IMarketplaceDataRepository
    {
        Task<IEnumerable<MarketplaceData>> GetAllAsync();
        Task<int> InsertAsync(MarketplaceData data);
                Task ClearAsync();
    }
}