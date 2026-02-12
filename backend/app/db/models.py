from datetime import datetime

from sqlalchemy import Column, Integer, String, DateTime, Text
from sqlalchemy.orm import declarative_base


Base = declarative_base()


class ScamReport(Base):
    __tablename__ = "scam_reports"

    id = Column(Integer, primary_key=True, index=True)
    url = Column(String(500), nullable=False, index=True)
    description = Column(Text, nullable=False)
    evidence = Column(Text, nullable=True)
    category = Column(String(100), nullable=False, default="unspecified")
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

