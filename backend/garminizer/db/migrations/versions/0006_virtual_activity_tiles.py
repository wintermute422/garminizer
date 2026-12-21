"""Drop explorer tiles of virtual activities

Virtual activities (trainer apps such as Tacx or Zwift: sport type virtual_ride, virtual_run)
carry the GPS track of a simulated course, e.g. a lake in Japan ridden at home. The analytics
pipeline no longer stores explorer tiles for them; this removes the tiles stored before. Their
activity_track rows stay (the activity page still shows the virtual course).

Revision ID: 0006
Revises: 0005
Create Date: 2026-12-21 10:00:00.000000
"""

from __future__ import annotations

from collections.abc import Sequence

from alembic import op

revision: str = "0006"
down_revision: str | None = "0005"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

DELETE_VIRTUAL_TILES = """
    DELETE FROM garmin.activity_tile t
    USING garmin.activity a
    WHERE a.activity_id = t.activity_id AND a.sport_type LIKE 'virtual%'
"""


def upgrade() -> None:
    op.execute(DELETE_VIRTUAL_TILES)


def downgrade() -> None:
    """Data only: the deleted tiles are not restored (`garminizer analytics refresh --force` with the
    older code would)."""
