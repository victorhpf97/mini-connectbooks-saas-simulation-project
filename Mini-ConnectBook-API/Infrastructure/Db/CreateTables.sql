CREATE TABLE IF NOT EXISTS MarketplaceData (
    Id INTEGER PRIMARY KEY AUTOINCREMENT,
    MarketplaceName TEXT NOT NULL,
    TotalSales REAL NOT NULL,
    TotalFees REAL NOT NULL,
  
    -- MarketplaceName	TotalSales	TotalFees	NetRevenue
    -- Amazon	         2000	     200	     1800

    -- NetRevenue = TotalSales - TotalFees

    NetRevenue REAL NOT NULL,
    SyncDate TEXT NOT NULL
);

