import { useRef, useState } from 'react'
import { emptyStationForm } from '../data/stations.js'
import Icon from '../components/Icon.jsx'

function createSensor() {
  return { id: Date.now() + Math.random(), type: '', model: '', unit: '', status: 'Aktif' }
}

function createNode(index, value = {}) {
  return {
    id: value.id ?? `node-${Date.now()}-${index}`,
    code: value.code ?? '',
    installedAt: value.installedAt ?? '2025-05-15',
    status: value.status ?? 'Aktif',
    sensors: value.sensors?.length ? value.sensors : [createSensor()],
  }
}

function getInitialNodes(station) {
  if (station?.nodes?.length) return station.nodes.map((node, index) => createNode(index + 1, node))
  return [createNode(1, station?.node ? { code: station.node } : {})]
}

export default function ManageStationsPage({ station, onCancel, onSave }) {
  const [form, setForm] = useState(() => ({ ...emptyStationForm, ...station }))
  const [nodes, setNodes] = useState(() => getInitialNodes(station))
  const dateInputs = useRef(new Map())

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function updateNode(nodeId, field, value) {
    setNodes((current) => current.map((node) => node.id === nodeId ? { ...node, [field]: value } : node))
  }

  function updateSensor(nodeId, sensorId, field, value) {
    setNodes((current) => current.map((node) => node.id === nodeId
      ? {
          ...node,
          sensors: node.sensors.map((sensor) => sensor.id === sensorId ? { ...sensor, [field]: value } : sensor),
        }
      : node))
  }

  function addSensor(nodeId) {
    setNodes((current) => current.map((node) => node.id === nodeId
      ? { ...node, sensors: [...node.sensors, createSensor()] }
      : node))
  }

  function addNode() {
    setNodes((current) => [...current, createNode(current.length + 1)])
  }

  function removeNode(nodeId) {
    setNodes((current) => current.length > 1
      ? current.filter((node) => node.id !== nodeId)
      : current)
  }

  function removeSensor(nodeId, sensorId) {
    setNodes((current) => current.map((node) => {
      if (node.id !== nodeId || node.sensors.length <= 1) return node
      return { ...node, sensors: node.sensors.filter((sensor) => sensor.id !== sensorId) }
    }))
  }

  function openDatePicker(nodeId) {
    const dateInput = dateInputs.current.get(nodeId)
    if (!dateInput) return

    if (typeof dateInput.showPicker === 'function') {
      dateInput.showPicker()
      return
    }

    dateInput.focus()
    dateInput.click()
  }

  function saveStation(event) {
    event.preventDefault()
    onSave({
      ...station,
      ...form,
      id: station?.id ?? Date.now(),
      temperature: station?.temperature ?? null,
      ph: station?.ph ?? null,
      tds: station?.tds ?? null,
      turbidity: station?.turbidity ?? null,
      measuredAt: station?.measuredAt ?? 'Belum ada data',
      status: station?.status ?? 'Menunggu Data',
      nodes,
    })
  }

  return (
    <main className="manage-page">
      <form onSubmit={saveStation}>
        <section className="station-info-section">
          <h2>Informasi Water Refill Station</h2>
          <label className="field">
            <span>Nama <b>*</b></span>
            <input name="name" value={form.name} onChange={updateField} placeholder="Contoh : Stasiun Gedung 10" required />
          </label>
          <label className="field">
            <span>Lokasi <b>*</b></span>
            <input name="location" value={form.location} onChange={updateField} placeholder="Contoh : Lobby Gedung 10 Lantai 3" required />
          </label>
        </section>

        <section className="nodes-section">
          <h2>Informasi Node Sensor</h2>
          {nodes.map((node, nodeIndex) => (
            <fieldset className="node-card" key={node.id}>
              <div className="node-card-heading">
                <h3>Node Sensor {nodeIndex + 1}</h3>
                {nodes.length > 1 && (
                  <button type="button" className="remove-row-button" onClick={() => removeNode(node.id)}>
                    <Icon name="trash" size={14} /> Hapus node
                  </button>
                )}
              </div>
              <label className="field">
                <span>Kode <b>*</b></span>
                <input
                  value={node.code}
                  onChange={(event) => updateNode(node.id, 'code', event.target.value)}
                  placeholder="Contoh : NODE-001"
                  required
                />
              </label>
              <label className="field">
                <span>Tanggal Pemasangan <b>*</b></span>
                <div className="date-input">
                  <input
                    ref={(element) => {
                      if (element) dateInputs.current.set(node.id, element)
                      else dateInputs.current.delete(node.id)
                    }}
                    type="date"
                    value={node.installedAt}
                    onChange={(event) => updateNode(node.id, 'installedAt', event.target.value)}
                    required
                  />
                  <button
                    className="date-picker-button"
                    type="button"
                    aria-label={`Pilih tanggal pemasangan Node Sensor ${nodeIndex + 1}`}
                    onClick={() => openDatePicker(node.id)}
                  >
                    <Icon name="calendar" size={16} />
                  </button>
                </div>
              </label>
              <div className="field">
                <span>Status <b>*</b></span>
                <div className="radio-row">
                  {['Aktif', 'Tidak Aktif'].map((status) => (
                    <label key={status}>
                      <input
                        type="radio"
                        name={`node-status-${node.id}`}
                        checked={node.status === status}
                        onChange={() => updateNode(node.id, 'status', status)}
                      />
                      {status}
                    </label>
                  ))}
                </div>
              </div>

              <div className="sensor-list">
                <h3>Daftar Sensor</h3>
                {node.sensors.map((sensor, sensorIndex) => (
                  <div className="sensor-card" key={sensor.id}>
                    <div className="sensor-card-heading">
                      <h4>Sensor {sensorIndex + 1}</h4>
                      {node.sensors.length > 1 && (
                        <button
                          type="button"
                          className="remove-row-button"
                          onClick={() => removeSensor(node.id, sensor.id)}
                        >
                          <Icon name="trash" size={14} /> Hapus sensor
                        </button>
                      )}
                    </div>
                    <div className="sensor-fields">
                      <label className="field">
                        <span>Jenis <b>*</b></span>
                        <input
                          value={sensor.type}
                          onChange={(event) => updateSensor(node.id, sensor.id, 'type', event.target.value)}
                          placeholder="Contoh : pH"
                          required
                        />
                      </label>
                      <label className="field">
                        <span>Model <b>*</b></span>
                        <input
                          value={sensor.model}
                          onChange={(event) => updateSensor(node.id, sensor.id, 'model', event.target.value)}
                          placeholder="Contoh : PH-4502C"
                          required
                        />
                      </label>
                      <label className="field">
                        <span>Satuan <b>*</b></span>
                        <input
                          value={sensor.unit}
                          onChange={(event) => updateSensor(node.id, sensor.id, 'unit', event.target.value)}
                          placeholder="Contoh : pH Unit"
                          required
                        />
                      </label>
                      <div className="field">
                        <span>Status <b>*</b></span>
                        <div className="radio-column">
                          {['Aktif', 'Tidak Aktif'].map((status) => (
                            <label key={status}>
                              <input
                                type="radio"
                                name={`sensor-status-${sensor.id}`}
                                checked={sensor.status === status}
                                onChange={() => updateSensor(node.id, sensor.id, 'status', status)}
                              />
                              {status}
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <button className="outline-button" type="button" onClick={() => addSensor(node.id)}>
                  <Icon name="plus" size={15} /> Tambah Sensor
                </button>
              </div>
            </fieldset>
          ))}
          <button className="outline-button add-node-button" type="button" onClick={addNode}>
            <Icon name="plus" size={15} /> Tambah Node Sensor
          </button>
        </section>

        <div className="form-actions">
          <button className="button button-quiet" type="button" onClick={onCancel}>Batal</button>
          <button className="button button-primary" type="submit">
            <Icon name="check" size={16} /> Simpan Pencatatan
          </button>
        </div>
      </form>
    </main>
  )
}
