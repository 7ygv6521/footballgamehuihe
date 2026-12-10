export function createTeamCommands({ state, presets, players, bench, apply, substitute, record }) {
  const editable = () => state.phase === 'setup' || state.phase === 'halftime';
  const at = (slot) => players().find((p, i) => (p.formationSlot ?? i) === slot);
  function chooseFormation(index) {
    if (!editable() || !Number.isInteger(index) || !presets[index]) return false;
    apply(index);
    record();
    return true;
  }
  function exchange(a, b) {
    if (!editable() || !a || !b || !Number.isInteger(a.index) || !Number.isInteger(b.index))
      return false;
    const person = (r) =>
      r.kind === 'field' ? at(r.index) : r.kind === 'bench' ? bench()[r.index] : null;
    const first = person(a),
      second = person(b);
    if (
      !first ||
      !second ||
      first === second ||
      (a.expected != null && a.expected !== first.num) ||
      (b.expected != null && b.expected !== second.num)
    )
      return false;
    if (a.kind === b.kind) {
      if (a.kind !== 'field' || !a.index || !b.index) return false;
      first.formationSlot = b.index;
      second.formationSlot = a.index;
      apply(state.formationIndex);
    } else {
      if (first.role.includes('门将') !== second.role.includes('门将')) return false;
      const field = a.kind === 'field' ? a : b,
        reserve = a.kind === 'bench' ? a : b;
      if (!substitute(reserve.index, players().indexOf(at(field.index)))) return false;
      if (state.phase === 'setup') apply(state.formationIndex);
    }
    record();
    return true;
  }
  return { editable, at, chooseFormation, exchange, presets };
}
