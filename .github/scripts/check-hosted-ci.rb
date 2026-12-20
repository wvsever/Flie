# frozen_string_literal: true

# No external dependencies: use the GitHub-hosted Ubuntu image's Ruby/Psych.
require 'yaml'

module HostedCi
  APPROVED_RUNNERS = ['ubuntu-24.04'].freeze

  def self.validate(text, path)
    begin
      workflow = YAML.safe_load(text, aliases: false)
    rescue Psych::Exception => error
      raise "#{path}: invalid workflow YAML: #{error.message}"
    end
    jobs = workflow.is_a?(Hash) && workflow['jobs']
    raise "#{path}: missing jobs mapping" unless jobs.is_a?(Hash) && !jobs.empty?

    jobs.each do |name, job|
      unless job.is_a?(Hash) && !job.key?('uses') && APPROVED_RUNNERS.include?(job['runs-on'])
        raise "#{path}: #{name}: require a literal approved GitHub-hosted runner; reusable workflows require policy review"
      end
    end
  end

  def self.verify_environment(value)
    raise 'Required CI must run in a GitHub-hosted environment' unless value == 'github-hosted'
  end

  def self.self_test
    validate("jobs:\n  test:\n    runs-on: ubuntu-24.04\n", 'valid')
    rejected = [
      "jobs:\n  test:\n    runs-on: self-hosted\n",
      "jobs:\n  test:\n    runs-on: [self-hosted, linux]\n",
      "jobs:\n  test:\n    runs-on: ${{ matrix.runner }}\n",
      "jobs:\n  test:\n    runs-on:\n      group: private\n",
      "jobs:\n  test:\n    uses: owner/repo/.github/workflows/test.yml@main\n",
      "jobs: {}\n",
      "jobs:\n  test:\n    runs-on: ubuntu-24.04\n  unsafe:\n    runs-on: self-hosted\n"
    ]
    rejected.each do |fixture|
      begin
        validate(fixture, 'fixture')
      rescue RuntimeError
        next
      end
      raise "Unexpectedly accepted runner fixture: #{fixture}"
    end
    begin
      validate("jobs:\n  test: [\n", 'broken-workflow.yml')
    rescue RuntimeError => error
      raise unless error.message.include?('broken-workflow.yml: invalid workflow YAML')
    else
      raise 'Unexpectedly accepted malformed workflow YAML'
    end
    verify_environment('github-hosted')
    ['', 'self-hosted', nil].each do |value|
      begin
        verify_environment(value)
      rescue RuntimeError
        next
      end
      raise "Unexpectedly accepted runner environment: #{value.inspect}"
    end
    puts 'Hosted CI policy regression cases passed'
  end
end

if ARGV == ['--self-test']
  HostedCi.self_test
elsif ARGV.empty?
  HostedCi.verify_environment(ENV['FLIE_RUNNER_ENVIRONMENT'])
  root = File.expand_path('../..', __dir__)
  paths = Dir.glob(File.join(root, '.github/workflows/*.{yml,yaml}')).sort
  raise 'No workflows found' if paths.empty?

  paths.each { |path| HostedCi.validate(File.read(path), path) }
  puts "Hosted CI policy verified for #{paths.length} workflows"
else
  abort 'Usage: check-hosted-ci.rb [--self-test]'
end
