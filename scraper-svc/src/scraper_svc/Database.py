import scraper_svc.globals as g
from sqlalchemy.ext.asyncio import AsyncEngine, AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy import URL



class Database:
	_engine: AsyncEngine | None
	_SessionLocal: async_sessionmaker[AsyncSession] | None

	class DatabaseError(Exception):
		pass

	def __init__(self) -> None:
		self._engine = None
		self._SessionLocal = None
	
	def init_database(self, url: URL) -> None:
		self._log("Initializing database")

		self._engine = create_async_engine(url)
		self._SessionLocal = async_sessionmaker(
			bind=self._engine,
			expire_on_commit=False,
		)

	def _log(self, msg: str):
		g.logger.info("Database: %s", msg)

	def _error(self, msg:str):
		raise self.DatabaseError(f"Database: {msg}")

	def get_session(self):
		if self._SessionLocal is None:
			self._error("AsyncSession local is not initialized")
		return (self._SessionLocal())

	async def close(self):
		if self._engine:
			await self._engine.dispose()
	

