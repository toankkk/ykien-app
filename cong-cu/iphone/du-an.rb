# Thêm phần của Zoyume vào dự án Xcode do Capacitor tạo. Chạy: ruby du-an.rb <thư mục ios/App> <thư mục cong-cu/iphone> <số bản>
require 'xcodeproj'
require 'fileutils'
app, src, so = ARGV
p = Xcodeproj::Project.open("#{app}/App.xcodeproj")
t = p.targets.find { |x| x.name == 'App' }
g = p.main_group.find_subpath('App', false)
FileUtils.cp("#{src}/PrivacyInfo.xcprivacy", "#{app}/App/")
FileUtils.cp("#{src}/App.entitlements", "#{app}/App/")
t.resources_build_phase.add_file_reference(g.new_file('PrivacyInfo.xcprivacy'))
v = g.new_variant_group('InfoPlist.strings')
%w[en vi].each do |l|
  FileUtils.mkdir_p("#{app}/App/#{l}.lproj")
  FileUtils.cp("#{src}/quyen.#{l}.strings", "#{app}/App/#{l}.lproj/InfoPlist.strings")
  v.new_file("#{l}.lproj/InfoPlist.strings").name = l
end
t.resources_build_phase.add_file_reference(v)
p.root_object.known_regions = (p.root_object.known_regions + %w[en vi]).uniq
t.build_configurations.each do |c|
  c.build_settings.merge!('CODE_SIGN_ENTITLEMENTS' => 'App/App.entitlements', 'TARGETED_DEVICE_FAMILY' => '1',
                          'MARKETING_VERSION' => "1.0.#{so}", 'CURRENT_PROJECT_VERSION' => so)
end
p.save
