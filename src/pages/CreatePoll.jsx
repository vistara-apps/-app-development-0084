import React, { useState } from 'react'
import { Plus, X, Send, Image, Video, Hash } from 'lucide-react'
import { usePoll } from '../context/PollContext'
import { useUser } from '../context/UserContext'

export default function CreatePoll() {
  const { createPoll } = usePoll()
  const { addPoints } = useUser()
  const [formData, setFormData] = useState({
    question: '',
    options: ['', ''],
    type: 'single',
    endDate: '',
    isPublic: true,
    allowMedia: false
  })

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options]
    newOptions[index] = value
    setFormData(prev => ({ ...prev, options: newOptions }))
  }

  const addOption = () => {
    if (formData.options.length < 6) {
      setFormData(prev => ({
        ...prev,
        options: [...prev.options, '']
      }))
    }
  }

  const removeOption = (index) => {
    if (formData.options.length > 2) {
      const newOptions = formData.options.filter((_, i) => i !== index)
      setFormData(prev => ({ ...prev, options: newOptions }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.question.trim()) return
    
    const validOptions = formData.options.filter(opt => opt.trim())
    if (validOptions.length < 2) return

    const pollData = {
      ...formData,
      options: validOptions,
      endDate: formData.endDate ? new Date(formData.endDate) : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    }

    createPoll(pollData)
    addPoints(50) // Reward for creating a poll
    
    // Reset form
    setFormData({
      question: '',
      options: ['', ''],
      type: 'single',
      endDate: '',
      isPublic: true,
      allowMedia: false
    })

    alert('Poll created successfully! +50 points earned.')
  }

  const pollTypes = [
    { id: 'single', label: 'Single Choice', icon: Hash },
    { id: 'multiple', label: 'Multiple Choice', icon: Hash },
    { id: 'quiz', label: 'Quiz', icon: Hash }
  ]

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Create New Poll</h1>
        <p className="text-text-secondary mt-1">Engage your community with interactive polls</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="card space-y-6">
        {/* Question */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Poll Question
          </label>
          <textarea
            name="question"
            value={formData.question}
            onChange={handleInputChange}
            placeholder="What would you like to ask your community?"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            rows={3}
            required
          />
        </div>

        {/* Poll Type */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Poll Type
          </label>
          <div className="grid grid-cols-3 gap-3">
            {pollTypes.map(type => {
              const Icon = type.icon
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, type: type.id }))}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    formData.type === type.id
                      ? 'border-primary bg-blue-50 text-primary'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5 mx-auto mb-2" />
                  <span className="text-sm font-medium">{type.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Options */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Poll Options
          </label>
          <div className="space-y-3">
            {formData.options.map((option, index) => (
              <div key={index} className="flex gap-3">
                <input
                  type="text"
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  placeholder={`Option ${index + 1}`}
                  className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  required
                />
                {formData.options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeOption(index)}
                    className="p-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
          </div>
          
          {formData.options.length < 6 && (
            <button
              type="button"
              onClick={addOption}
              className="mt-3 flex items-center gap-2 text-primary hover:text-primary/80 font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Option
            </button>
          )}
        </div>

        {/* Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              End Date (Optional)
            </label>
            <input
              type="datetime-local"
              name="endDate"
              value={formData.endDate}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>

          <div className="space-y-4">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="isPublic"
                checked={formData.isPublic}
                onChange={handleInputChange}
                className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
              />
              <span className="text-sm font-medium text-text-primary">Public Poll</span>
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="allowMedia"
                checked={formData.allowMedia}
                onChange={handleInputChange}
                className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
              />
              <span className="text-sm font-medium text-text-primary">Allow Media Responses</span>
            </label>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setFormData({
              question: '',
              options: ['', ''],
              type: 'single',
              endDate: '',
              isPublic: true,
              allowMedia: false
            })}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary flex items-center gap-2"
            disabled={!formData.question.trim() || formData.options.filter(opt => opt.trim()).length < 2}
          >
            <Send className="w-4 h-4" />
            Create Poll
          </button>
        </div>
      </form>

      {/* Premium Features */}
      <div className="card bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
            <Video className="w-4 h-4 text-white" />
          </div>
          <h3 className="font-semibold text-text-primary">Premium Features</h3>
        </div>
        <p className="text-sm text-text-secondary mb-4">
          Unlock advanced poll types, media support, and detailed analytics with our premium features.
        </p>
        <div className="flex gap-3">
          <button className="btn-primary text-sm px-4 py-2">
            Upgrade Now
          </button>
          <button className="text-primary text-sm font-medium">
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}