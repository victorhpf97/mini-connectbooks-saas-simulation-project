using Dapper;
using Domain.Entities;
using Domain.Interfaces;
using System.Data;

namespace Infrastructure.Repositories
{
    public class MarketplaceDataRepository : IMarketplaceDataRepository
    {
        private readonly IDbConnection _connection;

        public MarketplaceDataRepository(IDbConnection connection)
        {
            _connection = connection;
        }

        public async Task<IEnumerable<MarketplaceData>> GetAllAsync()
        {
            var query = "SELECT * FROM MarketplaceData";
            return await _connection.QueryAsync<MarketplaceData>(query);
        }

        public async Task<int> InsertAsync(MarketplaceData data)
        {
            var query = @"INSERT INTO MarketplaceData 
                        (MarketplaceName, TotalSales, TotalFees, NetRevenue, SyncDate)
                        VALUES (@MarketplaceName, @TotalSales, @TotalFees, @NetRevenue, @SyncDate);
                        SELECT last_insert_rowid();";

            return await _connection.ExecuteScalarAsync<int>(query, data);
        }

        public async Task ClearAsync()
        {
            // Disable foreign key constraints temporarily
            await _connection.ExecuteAsync("PRAGMA foreign_keys = OFF");
            await _connection.ExecuteAsync("DELETE FROM MarketplaceData");
            // Re-enable foreign key constraints
            await _connection.ExecuteAsync("PRAGMA foreign_keys = ON");
        }
    }
}